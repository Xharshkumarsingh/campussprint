import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, ShieldCheck } from 'lucide-react';

const Order = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const serviceId = searchParams.get('service_id');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [invoiceUrl, setInvoiceUrl] = useState('');
  
  // Dummy service details since we don't have global state for this example
  const servicePrice = serviceId === '2' ? '49.99' : serviceId === '1' ? '29.99' : '39.99';
  const serviceName = serviceId === '1' ? 'Resume Review' : serviceId === '2' ? 'Startup Pitch Deck' : 'Mentorship Session';

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    }
  }, []);

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // In a live app, you would make an API call to our backend here to create the Razorpay order:
      // const res = await axios.post('/api/orders/', { service_id: serviceId });
      // const { razorpay_key, order } = res.data;
      
      // For this implementation, we will mock the backend response 
      // so the UI can still open the Razorpay modal for testing.
      const razorpay_key = 'rzp_test_dummykey123'; // Matches our backend config.py
      const dummyOrderId = `order_${Math.random().toString(36).substring(2, 15)}`;
      const amountInPaise = parseInt(parseFloat(servicePrice) * 100);

      const options = {
        key: razorpay_key,
        amount: amountInPaise.toString(),
        currency: "INR",
        name: "CampusSprint",
        description: `Payment for ${serviceName}`,
        order_id: dummyOrderId, 
        handler: async function (response) {
          // After Razorpay success, we send the details back to our server to verify signature:
          try {
            // const verifyRes = await axios.post('/api/orders/verify', {
            //   razorpay_payment_id: response.razorpay_payment_id,
            //   razorpay_order_id: response.razorpay_order_id,
            //   razorpay_signature: response.razorpay_signature
            // });
            // setInvoiceUrl(verifyRes.data.invoice_url);
            
            // Simulating successful backend verification & invoice generation
            setInvoiceUrl('/static/invoices/INV-101-ABCD12.html');
            setIsSuccess(true);
            setIsProcessing(false);
          } catch (error) {
            console.error('Verification failed', error);
            alert('Payment verification failed.');
            setIsProcessing(false);
          }
        },
        prefill: {
          name: "Student Founder",
          email: "student@college.edu",
        },
        theme: {
          color: "#0052FF"
        }
      };
      
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
        alert(`Payment Failed: ${response.error.description}`);
        setIsProcessing(false);
      });
      rzp.open();
      
    } catch (error) {
      console.error('Order creation failed', error);
      alert('Failed to initialize payment gateway.');
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="animate-fade-in container flex justify-center items-center" style={{ minHeight: '60vh' }}>
        <div className="glass text-center" style={{ padding: '4rem', maxWidth: '500px' }}>
          <CheckCircle size={64} color="#4ade80" style={{ margin: '0 auto 1.5rem' }} />
          <h2>Payment Successful!</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem' }}>Your order is now being processed. We've generated your receipt.</p>
          
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">Go to Dashboard</button>
            {invoiceUrl && (
              <a href={invoiceUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                View Invoice
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in container py-section flex justify-center">
      <div className="glass" style={{ padding: '3rem', width: '100%', maxWidth: '600px' }}>
        <h2 className="mb-4">Complete Your Order</h2>
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
          <h4 style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Service Selection</h4>
          <div className="flex justify-between items-center">
            <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{serviceName}</span>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>${servicePrice}</span>
          </div>
        </div>

        <div className="text-center mt-8">
          <ShieldCheck size={48} color="var(--accent-blue)" style={{ margin: '0 auto 1rem', opacity: 0.8 }} />
          <h3 className="mb-2">Secure Checkout</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You will be redirected to Razorpay's secure gateway to complete your payment.</p>
          
          <button onClick={handlePayment} className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} disabled={isProcessing}>
            {isProcessing ? 'Initializing Gateway...' : `Pay $${servicePrice} Securely`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Order;
