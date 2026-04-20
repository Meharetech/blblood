import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const SliderContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
`;

const Slide = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => (props.active ? 1 : 0)};
  transition: opacity 0.5s ease-in-out;
  background-image: url(${props => props.image});
  background-size: cover;
  background-position: center;
`;

const Content = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 1;
  width: 80%;
  max-width: 800px;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  span {
    color: #ff4444;
  }
`;

const Description = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

const SecondaryButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const DonateButton = styled.button`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;

  &:hover {
    background-color: #ff2222;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const EmergencyButton = styled.button`
  padding: 1rem 2rem;
  font-size: 1.2rem;
  background-color: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;

  &:hover {
    background-color: white;
    color: #ff4444;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const DriverButton = styled.button`
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;

  &:hover {
    background-color: #45a049;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const HospitalButton = styled.button`
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;

  &:hover {
    background-color: #1976D2;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
`;

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      image: '/images/banner1.jpeg',
      title: 'Every Drop Saves Lives',
      description: 'Your blood donation can save up to three lives. Join our community of donors today.',
    },
    {
      image: '/images/banner2.jpeg',
      title: 'Be a Hero',
      description: 'Make a difference in someone\'s life by donating blood. Every donation counts.',
    },
    {
      image: '/images/banner3.jpeg',
      title: 'Together We Can',
      description: 'Join our mission to ensure blood availability for those in need.',
    },
    {
      image: '/images/banner4.jpeg',
      title: 'Give Life',
      description: 'Your simple act of kindness can give someone a second chance at life.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <SliderContainer>
      {slides.map((slide, index) => (
        <Slide key={index} active={index === currentSlide} image={slide.image}>
          <Overlay />
          <Content>
            <Title>
              {slide.title.split(' ').map((word, i, arr) => 
                i === arr.length - 1 ? <span key={i}>{word}</span> : word + ' '
              )}
            </Title>
            <Description>{slide.description}</Description>
            <ButtonContainer>
              <DonateButton onClick={() => navigate('/emergency-blood')}>
                Donate Blood
              </DonateButton>
              <EmergencyButton onClick={() => navigate('/login')}>
                Emergency Blood Request
              </EmergencyButton>
            </ButtonContainer>
            <SecondaryButtonContainer>
              <DriverButton onClick={() => navigate('/vehicle/register')}>
                Register as Driver
              </DriverButton>
              <HospitalButton onClick={() => navigate('/register-hospital')}>
                Register as Hospital
              </HospitalButton>
            </SecondaryButtonContainer>
          </Content>
        </Slide>
      ))}
    </SliderContainer>
  );
};

export default ImageSlider;
