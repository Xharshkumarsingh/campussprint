from . import db
from datetime import datetime

class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    service_id = db.Column(db.Integer, db.ForeignKey('services.id'), nullable=False)
    status = db.Column(db.String(50), default='Pending') # Pending, Processing, Completed
    payment_status = db.Column(db.String(50), default='Unpaid')
    amount = db.Column(db.Numeric(10, 2), nullable=False)
    razorpay_order_id = db.Column(db.String(100), nullable=True)
    razorpay_payment_id = db.Column(db.String(100), nullable=True)
    razorpay_signature = db.Column(db.String(255), nullable=True)
    invoice_url = db.Column(db.String(255), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship('User', backref=db.backref('orders', lazy=True))
    service = db.relationship('Service', backref=db.backref('orders', lazy=True))

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'service_id': self.service_id,
            'service_title': self.service.title if self.service else None,
            'user_email': self.user.email if self.user else None,
            'status': self.status,
            'payment_status': self.payment_status,
            'amount': float(self.amount),
            'razorpay_order_id': self.razorpay_order_id,
            'invoice_url': self.invoice_url,
            'created_at': self.created_at.isoformat()
        }
