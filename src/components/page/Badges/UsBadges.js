 import React, { useEffect, useRef } from 'react'; 
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, Avatar } from '@mui/material';
import { userBadges } from '../../Store/slices/authSlice';
import classes from '../container1.module.css';


const Achievement = ({ title, criteria, rarity, icon }) => (
  <Box sx={{ display: 'flex',alignItems: 'center',gap: 4, paddingY: 3,paddingX: 4, borderRadius: '12px',transition: 'all 0.3s ease',width: '100%',backgroundColor: 'rgba(255, 255, 255, 0.05)',}}>
      <Avatar alt="Icon" src={icon} sx={{width: 80,height: 80,border: '2px solid #3c9ee7',bgcolor: 'transparent',}}/>
      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 'bold',color: 'white',
            fontSize: {xs: '1rem',sm: '1.3rem',md: '1.5rem',lg: '1.75rem', },
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#cbd5e0',
            fontSize: {
              xs: '0.75rem',
              sm: '0.95rem',
              md: '1.1rem',
            },
            mt: 0.5,
          }}
        >
          {criteria}
        </Typography>
      </Box>
    </Box>
);

const UsBadges = () => {
  const dispatch = useDispatch();
  const { badges, isLoading, error, token } = useSelector((state) => state.auth);
  const hasFetched = useRef(false); // Prevent multiple fetches

  // Fetch badges only once
  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(userBadges())
        .unwrap()
        .catch((err) => {
          
        });
    }
  }, [dispatch, token]);

  const achievements = badges?.badges || [];
  console.log("achievements: ",achievements)

  if (error) {
      return (
        <Box sx={{ backgroundColor: 'transparent', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        </Box>
      );
    }
  
    if (isLoading) {
      return (
        <Box sx={{ backgroundColor: 'transparent', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="h6">
            Loading...
          </Typography>
        </Box>
      );
    }

    if (!badges.length === 0) {
      return (
        <Box sx={{ backgroundColor: 'transparent', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}>
          <Typography variant="h6">
            No badges found...
          </Typography>
        </Box>
      );
    }
  

  return (
    <Box sx={{ flexGrow: 1, p: 3, backgroundColor: 'transparent' }} className={classes.container1}>
      <Box sx={{ textAlign: 'center', mb: 4, pt: '90px' }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', color: 'white' }}>
          Your Badges 
        </Typography>
        <Typography variant="body1" color="#ccc" sx={{ mt: 1 }}>
          ***********Top performers in the DevClash community**********
        </Typography>
      </Box>
      <Box
        sx={{ display: 'grid',gap: 4,width: '100%', maxWidth: '100%',margin: '0 auto',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px , 1fr))'
          
        }}
      >
        {achievements.map((achievement, index) => (
          <Achievement {...achievement} key={index} />
        ))}
      </Box>
    </Box>
  );
};

export default UsBadges;
