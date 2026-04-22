import os
import uuid
from datetime import datetime

def generate_invoice_html(order, user, service):
    # Generates a simple HTML invoice and saves it in static/invoices
    # Returns the relative URL
    invoice_id = f"INV-{order.id}-{uuid.uuid4().hex[:6].upper()}"
    date_str = datetime.now().strftime("%Y-%m-%d")
    
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Invoice {invoice_id}</title>
        <style>
            body {{ font-family: Arial, sans-serif; padding: 40px; color: #333; }}
            .header {{ display: flex; justify-content: space-between; border-bottom: 2px solid #0052FF; padding-bottom: 20px; }}
            .brand {{ font-size: 24px; font-weight: bold; color: #0052FF; }}
            .details {{ margin-top: 40px; }}
            .table {{ width: 100%; border-collapse: collapse; margin-top: 20px; }}
            .table th, .table td {{ padding: 12px; border-bottom: 1px solid #ddd; text-align: left; }}
            .total {{ text-align: right; font-size: 20px; font-weight: bold; margin-top: 20px; }}
        </style>
    </head>
    <body>
        <div class="header">
            <div class="brand">CampusSprint</div>
            <div>
                <strong>Invoice:</strong> {invoice_id}<br>
                <strong>Date:</strong> {date_str}
            </div>
        </div>
        
        <div class="details">
            <strong>Billed To:</strong><br>
            {user.full_name}<br>
            {user.email}
        </div>
        
        <table class="table">
            <thead>
                <tr>
                    <th>Service</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{service.title}</td>
                    <td>${float(order.amount):.2f}</td>
                </tr>
            </tbody>
        </table>
        
        <div class="total">
            Total Paid: ${float(order.amount):.2f}
        </div>
        
        <div style="margin-top: 50px; text-align: center; color: #777;">
            Thank you for building with CampusSprint!
        </div>
    </body>
    </html>
    """
    
    filename = f"{invoice_id}.html"
    filepath = os.path.join(os.path.dirname(__file__), '..', 'static', 'invoices', filename)
    
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    
    with open(filepath, 'w') as f:
        f.write(html_content)
        
    return f"/static/invoices/{filename}"
