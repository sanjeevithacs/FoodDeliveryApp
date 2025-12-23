import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  TextField, 
  Card, 
  CardContent, 
  Grid,
  Divider,
  Alert,
  Paper,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { CreditCard, LocalShipping, CheckCircle } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 800,
  margin: '0 auto',
  borderRadius: 12,
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
}));

const StepIcon = styled(Box)(({ active, completed }) => ({
  width: 40,
  height: 40,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: completed 
    ? '#4caf50' 
    : active 
      ? '#1976d2' 
      : '#e0e0e0',
  color: completed || active ? '#fff' : '#9e9e9e',
  margin: '0 auto 8px',
}));

const steps = ['Shipping', 'Payment', 'Confirmation'];

// Mock cart items - In a real app, this would come from your cart state
const mockCartItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    price: 599,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },

  {
    id: 2,
    name: 'Chicken Burger',
    price: 9.99,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1615297928064-24977384d0da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const Payment = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    phone: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber] = useState(`#${Math.floor(100000 + Math.random() * 900000)}`);
  const navigate = useNavigate();

  useEffect(() => {
    if (activeStep === steps.length - 1 && !orderPlaced) {
      // If we're on the last step and order isn't placed yet, start processing
      console.log('Starting order processing from useEffect...');
      handleNext();
    }
  }, [activeStep, orderPlaced]);

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      // Show processing state immediately
      setOrderPlaced(false);
      
      // Simulate order processing with a longer delay
      const processingTime = 3000; // 3 seconds
      console.log(`Starting order processing (${processingTime}ms)...`);
      
      const timer = setTimeout(() => {
        console.log('Order processed, showing confirmation...');
        setOrderPlaced(true);
      }, processingTime);
      
      // Cleanup timer if component unmounts
      return () => clearTimeout(timer);
    }
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = () => {
    // In a real app, you would process the payment here
    console.log('Processing payment with:', { paymentMethod, cardDetails, shippingDetails });
    handleNext();
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>Shipping Information</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="First name"
                  name="firstName"
                  value={shippingDetails.firstName}
                  onChange={handleShippingChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Last name"
                  name="lastName"
                  value={shippingDetails.lastName}
                  onChange={handleShippingChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Address"
                  name="address"
                  value={shippingDetails.address}
                  onChange={handleShippingChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="City"
                  name="city"
                  value={shippingDetails.city}
                  onChange={handleShippingChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="ZIP / Postal code"
                  name="zip"
                  value={shippingDetails.zip}
                  onChange={handleShippingChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Phone number"
                  name="phone"
                  value={shippingDetails.phone}
                  onChange={handleShippingChange}
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 1:
        return (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>Payment Method</Typography>
            <Box sx={{ mb: 3 }}>
              <Button
                fullWidth
                variant={paymentMethod === 'card' ? 'contained' : 'outlined'}
                onClick={() => setPaymentMethod('card')}
                startIcon={<CreditCard />}
                sx={{
                  mb: 2,
                  py: 2,
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                }}
              >
                Credit/Debit Card
              </Button>
              {paymentMethod === 'card' && (
                <Box sx={{ mt: 3, p: 3, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Card number"
                        name="number"
                        value={cardDetails.number}
                        onChange={handleCardChange}
                        placeholder="1234 5678 9012 3456"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Name on card"
                        name="name"
                        value={cardDetails.name}
                        onChange={handleCardChange}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Expiry date"
                        name="expiry"
                        value={cardDetails.expiry}
                        onChange={handleCardChange}
                        placeholder="MM/YY"
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="CVV"
                        name="cvv"
                        value={cardDetails.cvv}
                        onChange={handleCardChange}
                        placeholder="123"
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}
              <Button
                fullWidth
                variant={paymentMethod === 'cash' ? 'contained' : 'outlined'}
                onClick={() => setPaymentMethod('cash')}
                startIcon={<LocalShipping />}
                sx={{
                  mt: 2,
                  py: 2,
                  justifyContent: 'flex-start',
                  textTransform: 'none',
                }}
              >
                Cash on Delivery
              </Button>
            </Box>
            <Alert severity="info" sx={{ mb: 3 }}>
              This is a demo payment. No real money will be charged.
            </Alert>
          </Box>
        );
      case 2:
        return (
          <Box sx={{ mt: 4 }}>
            {orderPlaced ? (
              <Box sx={{ textAlign: 'center' }}>
                <CheckCircle color="success" sx={{ fontSize: 80, mb: 2 }} />
                <Typography variant="h4" gutterBottom>Order Confirmed!</Typography>
                <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
                  Order #{orderNumber}
                </Typography>
                
                <Paper elevation={0} sx={{ p: 3, mb: 4, border: '1px solid #e0e0e0', borderRadius: 2, textAlign: 'left' }}>
                  <Typography variant="h6" gutterBottom sx={{ pb: 2, borderBottom: '1px solid #e0e0e0' }}>
                    Order Summary
                  </Typography>
                  
                  <Grid container spacing={4} sx={{ mt: 2 }}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>Shipping Details</Typography>
                      <Typography>{shippingDetails.firstName} {shippingDetails.lastName}</Typography>
                      <Typography>{shippingDetails.address}</Typography>
                      <Typography>{shippingDetails.city}, {shippingDetails.zip}</Typography>
                      <Typography>Phone: {shippingDetails.phone}</Typography>
                      <Typography sx={{ mt: 2, fontWeight: 'bold' }}>Payment Method:</Typography>
                      <Typography>{paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery'}</Typography>
                      {paymentMethod === 'card' && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Card ending in •••• {cardDetails.number.slice(-4)}
                        </Typography>
                      )}
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>Order Items</Typography>
                      {mockCartItems.map((item) => (
                        <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, pb: 2, borderBottom: '1px solid #f5f5f5' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              style={{ width: 50, height: 50, objectFit: 'cover', marginRight: 16, borderRadius: 4 }}
                            />
                            <Box>
                              <Typography variant="body1">{item.name}</Typography>
                              <Typography variant="body2" color="text.secondary">Qty: {item.quantity}</Typography>
                            </Box>
                          </Box>
                          <Typography>Rs. {(item.price * item.quantity).toFixed(2)}</Typography>
                        </Box>
                      ))}
                      
                      <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #e0e0e0' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography>Subtotal:</Typography>
                          <Typography>Rs. {mockCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography>Tax (10%):</Typography>
                          <Typography>Rs. {(mockCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.1).toFixed(2)}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, pt: 1, borderTop: '1px solid #e0e0e0' }}>
                          <Typography variant="subtitle1">Total:</Typography>
                          <Typography variant="subtitle1">
                            Rs. {(mockCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1).toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 3, fontStyle: 'italic' }}>
                    We've sent an order confirmation to your email.
                  </Typography>
                </Paper>
                
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4 }}>
                  <Button 
                    variant="contained" 
                    onClick={() => navigate('/')}
                    sx={{ px: 4 }}
                  >
                    Back to Home
                  </Button>
                  <Button 
                    variant="outlined"
                    onClick={() => navigate('/menu')}
                    sx={{ px: 4 }}
                  >
                    Order Again
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 6 }}>
                <Box className="spinner" sx={{ width: 60, height: 60, border: '4px solid #f3f3f3', borderTop: '4px solid #1976d2', borderRadius: '50%', animation: 'spin 1s linear infinite', mb: 3 }} />
                <Typography variant="h6" gutterBottom>Processing your order...</Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
                  Please wait while we confirm your order. This usually takes just a few moments.
                </Typography>
              </Box>
            )}
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Checkout
      </Typography>
      
      <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel
                StepIconComponent={({ active, completed }) => (
                  <StepIcon active={active} completed={completed}>
                    {completed ? <CheckCircle fontSize="small" /> : index + 1}
                  </StepIcon>
                )}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        <StyledCard>
          <CardContent>
            {renderStepContent(activeStep)}
            
            {activeStep < steps.length - 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button 
                  onClick={handleBack} 
                  disabled={activeStep === 0}
                >
                  Back
                </Button>
                <Button 
                  variant="contained" 
                  color="primary" 
                  onClick={activeStep === steps.length - 2 ? handlePlaceOrder : handleNext}
                  disabled={
                    (activeStep === 0 && (
                      !shippingDetails.firstName ||
                      !shippingDetails.lastName ||
                      !shippingDetails.address ||
                      !shippingDetails.city ||
                      !shippingDetails.zip ||
                      !shippingDetails.phone
                    )) ||
                    (activeStep === 1 && paymentMethod === 'card' && (
                      !cardDetails.number ||
                      !cardDetails.name ||
                      !cardDetails.expiry ||
                      !cardDetails.cvv
                    ))
                  }
                >
                  {activeStep === steps.length - 2 ? 'Place Order' : 'Next'}
                </Button>
              </Box>
            )}
          </CardContent>
        </StyledCard>
      </Paper>
    </Container>
  );
};

// Add CSS for the spinner
const styles = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Add the styles to the document head
const styleSheet = document.createElement('style');
styleSheet.type = 'text/css';
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default Payment;
