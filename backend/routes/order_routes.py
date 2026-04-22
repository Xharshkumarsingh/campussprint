from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
import razorpay
from models import db, Order, Service, User
from utils.invoice import generate_invoice_html

order_bp = Blueprint('order', __name__)

def get_razorpay_client():
    key_id = current_app.config['RAZORPAY_KEY_ID']
    key_secret = current_app.config['RAZORPAY_KEY_SECRET']
    return razorpay.Client(auth=(key_id, key_secret))

@order_bp.route('/', methods=['POST'])
@jwt_required()
def place_order():
    current_user = get_jwt_identity()
    data = request.get_json()

    if not data or not data.get('service_id'):
        return jsonify({'message': 'Service ID is required'}), 400

    service = Service.query.get(data['service_id'])
    if not service:
        return jsonify({'message': 'Service not found'}), 404

    client = get_razorpay_client()
    # Razorpay amount is in paise. Using 100 multiplier.
    payment_amount = int(float(service.price) * 100) 
    
    try:
        rzp_order = client.order.create({
            "amount": payment_amount,
            "currency": "INR",
            "receipt": f"receipt_usr_{current_user['id']}"
        })
    except Exception as e:
        return jsonify({'message': 'Error creating payment gateway order', 'error': str(e)}), 500

    new_order = Order(
        user_id=current_user['id'],
        service_id=service.id,
        amount=service.price,
        status='Pending',
        payment_status='Unpaid',
        razorpay_order_id=rzp_order['id']
    )
    db.session.add(new_order)
    db.session.commit()

    return jsonify({
        'message': 'Order placed successfully', 
        'order': new_order.to_dict(),
        'razorpay_key': current_app.config['RAZORPAY_KEY_ID']
    }), 201

@order_bp.route('/my-orders', methods=['GET'])
@jwt_required()
def get_my_orders():
    current_user = get_jwt_identity()
    orders = Order.query.filter_by(user_id=current_user['id']).all()
    return jsonify([order.to_dict() for order in orders]), 200

@order_bp.route('/verify', methods=['POST'])
@jwt_required()
def verify_payment():
    current_user = get_jwt_identity()
    data = request.get_json()
    
    razorpay_payment_id = data.get('razorpay_payment_id')
    razorpay_order_id = data.get('razorpay_order_id')
    razorpay_signature = data.get('razorpay_signature')
    
    if not all([razorpay_payment_id, razorpay_order_id, razorpay_signature]):
        return jsonify({'message': 'Missing payment verification details'}), 400
        
    order = Order.query.filter_by(razorpay_order_id=razorpay_order_id).first()
    if not order:
        return jsonify({'message': 'Order not found'}), 404
        
    client = get_razorpay_client()
    try:
        # Verify signature
        client.utility.verify_payment_signature({
            'razorpay_order_id': razorpay_order_id,
            'razorpay_payment_id': razorpay_payment_id,
            'razorpay_signature': razorpay_signature
        })
        
        # Payment is valid
        order.payment_status = 'Paid'
        order.status = 'Processing'
        order.razorpay_payment_id = razorpay_payment_id
        order.razorpay_signature = razorpay_signature
        
        # Generate Invoice
        user = User.query.get(order.user_id)
        service = Service.query.get(order.service_id)
        invoice_url = generate_invoice_html(order, user, service)
        order.invoice_url = invoice_url
        
        db.session.commit()
        
        return jsonify({
            'message': 'Payment successful', 
            'order': order.to_dict(),
            'invoice_url': invoice_url
        }), 200
        
    except razorpay.errors.SignatureVerificationError:
        return jsonify({'message': 'Payment verification failed'}), 400
