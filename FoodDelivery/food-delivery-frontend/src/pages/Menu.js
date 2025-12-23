import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box, 
  TextField, 
  Chip,
  IconButton,
  InputAdornment,
  Skeleton
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Search, Favorite, Share, AddShoppingCart, Star as StarIcon, AccessTime as AccessTimeIcon, FavoriteBorder as FavoriteBorderIcon } from '@mui/icons-material';

// Styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
  },
  '& .MuiCardContent-root': {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '16px',
    height: '100%',
    minHeight: '350px',
    '& > *:last-child': {
      marginTop: 'auto',
      width: '100%'
    }
  },
}));

const CardMediaWrapper = styled(CardMedia)({
  objectFit: 'cover',
  height: '200px',
  width: '100%',
  flexShrink: 0,
  borderBottom: '1px solid #f0f0f0',
});

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: '6px',
  textTransform: 'none',
  fontWeight: 500,
  padding: '8px 16px',
  transition: 'all 0.2s ease',
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '50px',
    backgroundColor: theme.palette.background.paper,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    },
    '& fieldset': {
      borderColor: 'transparent',
    },
    '&:hover fieldset': {
      borderColor: 'transparent',
    },
    '&.Mui-focused fieldset': {
      borderColor: 'transparent',
      boxShadow: `0 0 0 2px ${theme.palette.primary.main}40`,
    },
  },
}));

const CategoryChip = styled(Chip)(({ theme, selected }) => ({
  margin: '0 8px 12px 0',
  padding: '8px 16px',
  borderRadius: '50px',
  fontWeight: 600,
  fontSize: '0.9rem',
  transition: 'all 0.3s ease',
  backgroundColor: selected ? theme.palette.primary.main : theme.palette.grey[100],
  color: selected ? '#fff' : theme.palette.text.primary,
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
}));

const PriceTag = styled(Typography)(({ theme }) => ({
  display: 'inline-block',
  backgroundColor: theme.palette.primary.light,
  color: theme.palette.primary.contrastText,
  padding: '4px 12px',
  borderRadius: '50px',
  fontWeight: 700,
  fontSize: '0.95rem',
  marginTop: '8px',
}));

const RatingBadge = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: theme.palette.success.main,
  color: '#fff',
  padding: '4px 10px',
  borderRadius: '50px',
  position: 'absolute',
  top: '16px',
  right: '16px',
  zIndex: 1,
  '& .MuiSvgIcon-root': {
    fontSize: '1rem',
    marginRight: '4px',
  },
}));

// Categories for filtering
const categories = [
  'Burgers', 'Desserts', 'Drinks', 'Pasta', 'Pizza', 'Salads', 'Sushi'
];

// Mock data with updated menu items
const mockMenuItems = [
  // Burgers Category
  {
    id: 1,
    name: 'Classic Cheeseburger',
    description: 'Beef patty with American cheese, lettuce, and special sauce',
    price: 9.99,
    category: 'Burgers',
    rating: 4.6,
    prepTime: '15-20 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Beef patty', 'American cheese', 'Lettuce', 'Tomato', 'Pickles', 'Onion', 'Special sauce']
  },
  {
    id: 2,
    name: 'Chicken Burger',
    description: 'Grilled chicken breast with fresh vegetables and mayo',
    price: 10.99,
    category: 'Burgers',
    rating: 4.5,
    prepTime: '15-20 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1615297928064-24977384d0da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Grilled chicken', 'Lettuce', 'Tomato', 'Red onion', 'Mayo']
  },
  {
    id: 3,
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh vegetables and vegan mayo',
    price: 11.49,
    category: 'Burgers',
    rating: 4.4,
    prepTime: '15-20 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Veggie patty', 'Lettuce', 'Tomato', 'Red onion', 'Vegan mayo']
  },
  {
    id: 4,
    name: 'Bacon Cheese Burger',
    description: 'Juicy beef patty with crispy bacon and cheddar cheese',
    price: 12.99,
    category: 'Burgers',
    rating: 4.7,
    prepTime: '15-20 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Beef patty', 'Cheddar cheese', 'Bacon', 'Lettuce', 'Tomato', 'BBQ sauce']
  },
  {
    id: 5,
    name: 'Mushroom Swiss',
    description: 'Beef patty with sautéed mushrooms and Swiss cheese',
    price: 11.99,
    category: 'Burgers',
    rating: 4.6,
    prepTime: '15-20 min',
    isVeg: false,
    image: 'https://bing.com/th?id=OSK.6ada35457cbc9ef3934fe610caca7ef9',
    ingredients: ['Beef patty', 'Swiss cheese', 'Sautéed mushrooms', 'Caramelized onions', 'Garlic aioli']
  },

  // Desserts Category
  {
    id: 6,
    name: 'Chocolate Brownie',
    description: 'Warm chocolate brownie with vanilla ice cream',
    price: 6.99,
    category: 'Desserts',
    rating: 4.7,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Chocolate brownie', 'Vanilla ice cream', 'Chocolate sauce', 'Walnuts']
  },
  {
    id: 7,
    name: 'New York Cheesecake',
    description: 'Classic cheesecake with strawberry topping',
    price: 7.99,
    category: 'Desserts',
    rating: 4.8,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Cream cheese', 'Graham cracker crust', 'Strawberry topping']
  },
  {
    id: 8,
    name: 'Tiramisu',
    description: 'Italian dessert with coffee-soaked ladyfingers',
    price: 8.49,
    category: 'Desserts',
    rating: 4.9,
    prepTime: '5 min',
    isVeg: false,
    image: 'https://th.bing.com/th/id/OIP.9rLsDYsNHhfT7itVJzwGPQHaLH?w=204&h=374&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
    ingredients: ['Ladyfingers', 'Mascarpone cheese', 'Coffee', 'Cocoa powder']
  },
  {
    id: 9,
    name: 'Apple Pie',
    description: 'Classic apple pie with vanilla ice cream',
    price: 6.99,
    category: 'Desserts',
    rating: 4.6,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://th.bing.com/th/id/OSK.ca7b4ec746e1c1b3beb8dfa8f494ac38?w=200&h=126&c=7&rs=1&qlt=80&o=6&cdv=1&cb=ucfimg1&dpr=1.3&pid=16.1&ucfimg=1',
    ingredients: ['Apples', 'Cinnamon', 'Sugar', 'Pie crust', 'Vanilla ice cream']
  },

  // Drinks Category
  {
    id: 10,
    name: 'Iced Coffee',
    description: 'Chilled coffee with milk and sugar',
    price: 3.99,
    category: 'Drinks',
    rating: 4.5,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Coffee', 'Milk', 'Sugar', 'Ice']
  },
  {
    id: 11,
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.49,
    category: 'Drinks',
    rating: 4.6,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Fresh oranges']
  },
  {
    id: 12,
    name: 'Lemonade',
    description: 'Homemade lemonade with mint',
    price: 3.99,
    category: 'Drinks',
    rating: 4.4,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Fresh lemons', 'Sugar', 'Water', 'Mint leaves']
  },
  {
    id: 13,
    name: 'Iced Tea',
    description: 'Freshly brewed iced tea with lemon',
    price: 3.49,
    category: 'Drinks',
    rating: 4.3,
    prepTime: '5 min',
    isVeg: true,
    image: 'https://th.bing.com/th/id/OSK.723669ec2fea8d917b984d2716287d51?w=200&h=126&c=7&rs=1&qlt=80&o=6&cdv=1&cb=ucfimg1&dpr=1.3&pid=16.1&ucfimg=1',
    ingredients: ['Black tea', 'Lemon', 'Sugar', 'Ice']
  },

  // Pasta Category
  {
    id: 14,
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta with eggs, cheese, and pancetta',
    price: 14.99,
    category: 'Pasta',
    rating: 4.8,
    prepTime: '20-25 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Spaghetti', 'Eggs', 'Parmesan cheese', 'Pancetta', 'Black pepper']
  },
  {
    id: 15,
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce with garlic and red chili',
    price: 12.99,
    category: 'Pasta',
    rating: 4.6,
    prepTime: '15-20 min',
    isVeg: true,
    image: 'https://th.bing.com/th/id/OSK.558ba3e68cbada27d2cbb42b158cf80d?w=200&h=126&c=7&rs=1&qlt=80&o=6&cdv=1&cb=ucfimg1&dpr=1.3&pid=16.1&ucfimg=1',
    ingredients: ['Penne', 'Tomato sauce', 'Garlic', 'Red chili', 'Olive oil', 'Basil']
  },
  {
    id: 16,
    name: 'Fettuccine Alfredo',
    description: 'Creamy parmesan sauce with fettuccine',
    price: 15.99,
    category: 'Pasta',
    rating: 4.7,
    prepTime: '15-20 min',
    isVeg: true,
    image: 'https://bing.com/th?id=OSK.0e44f7ffc7d834257d6005c5fd2fe9cb',
    ingredients: ['Fettuccine', 'Heavy cream', 'Parmesan cheese', 'Butter', 'Garlic']
  },
  {
    id: 17,
    name: 'Lasagna',
    description: 'Layered pasta with meat sauce and cheese',
    price: 16.99,
    category: 'Pasta',
    rating: 4.8,
    prepTime: '30-35 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1619895092539-128d3ff7c0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Lasagna sheets', 'Ground beef', 'Tomato sauce', 'Ricotta', 'Mozzarella', 'Parmesan']
  },

  // Pizza Category
  {
    id: 18,
    name: 'Margherita',
    description: 'Classic pizza with tomato sauce and mozzarella',
    price: 12.99,
    category: 'Pizza',
    rating: 4.7,
    prepTime: '20-25 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Basil', 'Olive oil']
  },
  {
    id: 19,
    name: 'Pepperoni',
    description: 'Classic pepperoni pizza with mozzarella',
    price: 14.99,
    category: 'Pizza',
    rating: 4.8,
    prepTime: '20-25 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Pepperoni', 'Oregano']
  },
  {
    id: 20,
    name: 'Veggie Supreme',
    description: 'Loaded with fresh vegetables and cheese',
    price: 15.99,
    category: 'Pizza',
    rating: 4.6,
    prepTime: '20-25 min',
    isVeg: true,
    image: 'https://th.bing.com/th/id/OIP.8KTVp0PCz6iwKtFF4cYF1QHaHa?w=177&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
    ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella', 'Bell peppers', 'Mushrooms', 'Olives', 'Onions']
  },
  // {
  //   id: 21,
  //   name: 'BBQ Chicken',
  //   description: 'BBQ sauce, chicken, red onions, and cilantro',
  //   price: 16.99,
  //   category: 'Pizza',
  //   rating: 4.7,
  //   prepTime: '20-25 min',
  //   isVeg: false,
  //   image: 'https://www.bing.com/images/search?view=detailv2&iss=sbi&FORM=recidp&sbisrc=ImgDropper&q=Barbeque%20Chicken&imgurl=https://bing.com/th?id=OSK.5f405c1b6b7735abb1dd3f5f012626c1&idpbck=1&sim=4&pageurl=2c38f055562ecd37e59f2572d5b8297e&filters=ForceHighConfRecipe:%22true%22&idpp=recipe',
  //   ingredients: ['Pizza dough', 'BBQ sauce', 'Chicken', 'Red onions', 'Cilantro', 'Mozzarella']
  // },

  // Salads Category
  {
    id: 22,
    name: 'Caesar Salad',
    description: 'Romaine lettuce with Caesar dressing and croutons',
    price: 10.99,
    category: 'Salads',
    rating: 4.6,
    prepTime: '10 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Romaine lettuce', 'Parmesan cheese', 'Croutons', 'Caesar dressing', 'Black pepper']
  },
  {
    id: 23,
    name: 'Greek Salad',
    description: 'Fresh vegetables with feta and olives',
    price: 11.99,
    category: 'Salads',
    rating: 4.7,
    prepTime: '10 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Cucumber', 'Tomato', 'Red onion', 'Feta cheese', 'Kalamata olives', 'Olive oil']
  },
  {
    id: 24,
    name: 'Chicken Caesar',
    description: 'Grilled chicken with Caesar salad',
    price: 13.99,
    category: 'Salads',
    rating: 4.7,
    prepTime: '15 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Grilled chicken', 'Romaine lettuce', 'Parmesan', 'Croutons', 'Caesar dressing']
  },
  {
    id: 25,
    name: 'Caprese Salad',
    description: 'Fresh mozzarella, tomatoes, and basil',
    price: 11.49,
    category: 'Salads',
    rating: 4.6,
    prepTime: '10 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Fresh mozzarella', 'Tomatoes', 'Fresh basil', 'Olive oil', 'Balsamic glaze']
  },

  // Sushi Category
  {
    id: 30,
    name: 'California Roll',
    description: 'Crab, avocado, and cucumber roll',
    price: 12.99,
    category: 'Sushi',
    rating: 4.7,
    prepTime: '15 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sushi rice', 'Crab meat', 'Avocado', 'Cucumber', 'Nori', 'Sesame seeds']
  },
  {
    id: 31,
    name: 'Salmon Nigiri',
    description: 'Fresh salmon over pressed rice',
    price: 14.99,
    category: 'Sushi',
    rating: 4.8,
    prepTime: '10 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sushi rice', 'Fresh salmon', 'Wasabi', 'Soy sauce']
  },
  {
    id: 32,
    name: 'Spicy Tuna Roll',
    description: 'Spicy tuna with cucumber and scallions',
    price: 13.99,
    category: 'Sushi',
    rating: 4.7,
    prepTime: '15 min',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sushi rice', 'Spicy tuna', 'Cucumber', 'Scallions', 'Nori']
  },
  {
    id: 33,
    name: 'Vegetable Tempura Roll',
    description: 'Crispy tempura vegetables in a sushi roll',
    price: 11.99,
    category: 'Sushi',
    rating: 4.5,
    prepTime: '15 min',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ingredients: ['Sushi rice', 'Tempura vegetables', 'Nori', 'Soy sauce']
  }
];

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [menuItems, setMenuItems] = useState(mockMenuItems);
  const [loading, setLoading] = useState(true);
  const [expandedItem, setExpandedItem] = useState(null);
  const [quantity, setQuantity] = useState({});
  const [cart, setCart] = useState({});

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setMenuItems(mockMenuItems);
      setLoading(false);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    document.getElementById('menu-items')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleExpand = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const addToCart = (item) => {
    setCart(prevCart => ({
      ...prevCart,
      [item.id]: (prevCart[item.id] || 0) + 1
    }));
    
    const button = document.getElementById(`add-to-cart-${item.id}`);
    if (button) {
      button.classList.add('pulse');
      setTimeout(() => button.classList.remove('pulse'), 300);
    }
  };

  const handleIncrement = (itemId) => {
    setQuantity(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 1) + 1
    }));
  };

  const handleDecrement = (itemId) => {
    setQuantity(prev => ({
      ...prev,
      [itemId]: Math.max(1, (prev[itemId] || 1) - 1)
    }));
  };

  // Get unique categories from menu items
  const categories = React.useMemo(() => {
    const cats = new Set(menuItems.map(item => item.category));
    return Array.from(cats).sort();
  }, [menuItems]);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       (item.ingredients && item.ingredients.some(ing => 
                         ing.toLowerCase().includes(searchTerm.toLowerCase())
                       ));
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderSkeleton = () => (
    <Grid container spacing={4}>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item}>
          <StyledCard>
            <Skeleton variant="rectangular" height={200} />
            <CardContent>
              <Skeleton width="60%" height={32} />
              <Skeleton width="100%" height={60} style={{ margin: '10px 0' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Skeleton width="30%" height={36} />
                <Skeleton width="40%" height={40} />
              </Box>
            </CardContent>
          </StyledCard>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          Our Delicious Menu
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: '700px', mx: 'auto' }}>
          Discover our carefully crafted dishes made with the finest ingredients
        </Typography>
      </Box>
      
      <Box sx={{ mb: 4 }}>
        <StyledTextField
          fullWidth
          variant="outlined"
          placeholder="Search for dishes, ingredients, or cuisines..."
          value={searchTerm}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search color="action" />
              </InputAdornment>
            ),
            style: { paddingRight: 0 }
          }}
        />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Categories</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
            <CategoryChip
              key="All"
              label="All"
              selected={selectedCategory === 'All'}
              onClick={() => handleCategorySelect('All')}
              sx={{ mb: 1 }}
            />
            {categories.map((category) => (
              <CategoryChip
                key={category}
                label={category}
                selected={selectedCategory === category}
                onClick={() => handleCategorySelect(category)}
                sx={{ mb: 1 }}
              />
            ))}
          </Box>
        </Box>
      </Box>

      <Box id="menu-items">
        {loading ? (
          renderSkeleton()
        ) : filteredItems.length > 0 ? (
          <Grid container spacing={2}>
            {filteredItems.map((item) => (
              <Grid item xs={6} sm={4} md={3} key={item.id} sx={{ display: 'flex' }}>
                <StyledCard sx={{ 
                  width: '100%', 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  background: '#fff',
                  border: '1px solid #f0f0f0'
                }}>
                  <Box sx={{ position: 'relative' }}>
                    <CardMediaWrapper
                      component="img"
                      image={item.image}
                      alt={item.name}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        color: 'white',
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <StarIcon fontSize="small" sx={{ mr: 0.5 }} />
                      <span>{item.rating}</span>
                    </Box>
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        backgroundColor: item.isVeg ? 'success.main' : 'error.main',
                        color: 'white',
                        px: 1,
                        py: 0.5,
                        borderRadius: 1,
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        zIndex: 1,
                      }}
                    >
                      {item.isVeg ? 'VEG' : 'NON-VEG'}
                    </Box>
                  </Box>
                  <CardContent sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    p: 2,
                    '&:last-child': {
                      pb: 2
                    }
                  }}>
                    <Box sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 1,
                      minHeight: '72px'
                    }}>
                      <Typography
                        variant="subtitle1"
                        component="h2"
                        sx={{
                          fontWeight: 600,
                          mb: 0.5,
                          fontSize: '1rem',
                          lineHeight: 1.3,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          color: '#333',
                          minHeight: '2.6em'
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        color="primary" 
                        sx={{ 
                          fontWeight: 'bold',
                          fontSize: '0.95rem',
                          color: '#ff6b6b'
                        }}
                      >
                        Rs. {item.price.toFixed(2)}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        fontSize: '0.8rem',
                        color: '#666',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        minHeight: '2.4em',
                        lineHeight: 1.2
                      }}
                    >
                      {item.description}
                    </Typography>

                    {item.ingredients && item.ingredients.length > 0 && (
                      <Box sx={{
                        mb: 2,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 0.5,
                        minHeight: '32px',
                        alignItems: 'center',
                        '& .MuiChip-root': {
                          height: '24px',
                          '& .MuiChip-label': {
                            px: 1,
                            fontSize: '0.7rem',
                          }
                        }
                      }}>
                        {item.ingredients.slice(0, 3).map((ingredient, idx) => (
                          <Chip
                            key={idx}
                            label={ingredient}
                            size="small"
                            variant="outlined"
                          />
                        ))}
                        {item.ingredients.length > 3 && (
                          <Chip
                            label={`+${item.ingredients.length - 3}`}
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Box>
                    )}

                    <Box sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mt: 'auto',
                      pt: 1,
                      width: '100%'
                    }}>

                      <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'nowrap',
                        gap: 1,
                        '& .MuiIconButton-root': {
                          minWidth: '32px',
                          width: '32px',
                          height: '32px',
                          '&.Mui-disabled': {
                            opacity: 0.5,
                          }
                        }
                      }}>
                        <IconButton
                          size="small"
                          onClick={() => handleDecrement(item.id)}
                          disabled={!quantity[item.id] || quantity[item.id] <= 1}
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: '8px 0 0 8px',
                            backgroundColor: 'background.paper',
                            mr: 0
                          }}
                        >
                          -
                        </IconButton>

                        <Box
                          sx={{
                            px: 1.5,
                            py: 0.5,
                            borderTop: '1px solid',
                            borderBottom: '1px solid',
                            borderColor: 'divider',
                            backgroundColor: 'background.paper',
                            minWidth: '36px',
                            textAlign: 'center',
                            fontSize: '0.875rem',
                            lineHeight: '1.5',
                            fontWeight: 500
                          }}
                        >
                          {quantity[item.id] || 1}
                        </Box>

                        <IconButton
                          size="small"
                          onClick={() => handleIncrement(item.id)}
                          sx={{
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: '0 8px 8px 0',
                            backgroundColor: 'background.paper',
                            mr: 1,
                            ml: 0
                          }}
                        >
                          +
                        </IconButton>

                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          fullWidth
                          onClick={() => addToCart(item)}
                          sx={{
                            textTransform: 'none',
                            borderRadius: '6px',
                            backgroundColor: '#ff6b6b',
                            '&:hover': {
                              backgroundColor: '#ff5252',
                              boxShadow: 'none'
                            },
                            py: 1,
                            fontSize: '0.9rem',
                            fontWeight: 500
                          }}
                        >
                          Add to Cart
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ width: '100%', textAlign: 'center', py: 8, px: 3 }}>
            <img 
              src="https://cdn.dribbble.com/users/2382015/screenshots/6065978/no_result.gif" 
              alt="No results found" 
              style={{ maxWidth: '300px', marginBottom: '20px' }} 
            />
            <Typography variant="h5" gutterBottom>
              No menu items found
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '500px', mx: 'auto' }}>
              {searchTerm ? `No items found matching "${searchTerm}"` : 'No items available'}
            </Typography>
            <Button 
              variant="outlined" 
              color="primary" 
              sx={{ mt: 2 }}
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
            >
              Clear Filters
            </Button>
          </Box>
        )}
              <img 
                src="https://cdn.dribbble.com/users/2382015/screenshots/6065978/no_result.gif" 
                alt="No results found" 
                style={{ maxWidth: '300px', marginBottom: '20px' }} 
              />
              <Typography variant="h5" gutterBottom>
                No menu items found
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '500px', mx: 'auto' }}>
                We couldn't find any items matching "{searchTerm}". Try adjusting your search or filter criteria.
              </Typography>
      </Box>
    </Container>
  );
};

export default Menu;