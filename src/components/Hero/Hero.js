import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as S from './index.style';

const AnimatedSphere = () => {
  return (
    <Sphere args={[1, 100, 200]} scale={2.5}>
      <MeshDistortMaterial
        color="#6366f1"
        attach="material"
        distort={0.5}
        speed={2}
        roughness={0}
      />
    </Sphere>
  );
};

const Hero = () => {
  const containerRef = useRef(null);

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <S.HeroContainer id="home" ref={containerRef}>
      <S.HeroContent>
        <S.HeroTextContainer>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <S.Greeting>Hello, I'm</S.Greeting>
            <S.Name>
              <S.NameText>Urvashi</S.NameText>
              <S.NameText gradient>Sharma</S.NameText>
            </S.Name>
            <S.Title>
              <S.TitleWord>Software</S.TitleWord>
              <S.TitleWord>Engineer</S.TitleWord>
            </S.Title>
            <S.Description>
            Software Engineer building scalable, AI-powered web & mobile applications with React, React Native & Django.

I specialize in creating performant, modular frontend architectures and integrating intelligent backend systems to deliver business-driven solutions.
            </S.Description>
            <S.ButtonContainer>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <S.PrimaryButton onClick={scrollToNext}>
                  View My Work
                </S.PrimaryButton>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <S.SecondaryButton href="#contact">
                  Get In Touch
                </S.SecondaryButton>
              </motion.div>
            </S.ButtonContainer>
          </motion.div>
        </S.HeroTextContainer>

        <S.HeroVisual>
          <S.CanvasContainer>
            <Canvas>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <AnimatedSphere />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
            </Canvas>
          </S.CanvasContainer>
        </S.HeroVisual>
      </S.HeroContent>

      <S.ScrollIndicator>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <S.ScrollArrow>↓</S.ScrollArrow>
        </motion.div>
      </S.ScrollIndicator>

      <S.BackgroundElements>
        <S.Blob1 />
        <S.Blob2 />
        <S.Blob3 />
      </S.BackgroundElements>
    </S.HeroContainer>
  );
};

export default Hero;
