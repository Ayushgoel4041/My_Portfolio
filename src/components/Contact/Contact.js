import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'urvashisharma983@gmail.com', link: 'mailto:urvashisharma983@gmail.com' },
    { icon: '📱', label: 'Phone', value: '+91-7417069005', link: 'tel:+917417069005' },
    { icon: '📍', label: 'Location', value: 'Noida, India', link: '#' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/Urvashi-sharma', link: 'https://www.linkedin.com/in/urvashi-sharma-54259021b' },
  ];

  return (
    <S.ContactContainer id="contact">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get In <S.TitleHighlight>Touch</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.ContactContent>
        <S.ContactColumn
          as={motion.div}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <S.ContactInfoCard>
            <S.ContactInfoTitle>Let's Connect</S.ContactInfoTitle>
            <S.ContactInfoDescription>
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of your visions. Feel free to reach out!
            </S.ContactInfoDescription>
            <S.ContactInfoList>
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <S.ContactInfoItem href={info.link}>
                    <S.ContactIcon>{info.icon}</S.ContactIcon>
                    <S.ContactInfoContent>
                      <S.ContactInfoLabel>{info.label}</S.ContactInfoLabel>
                      <S.ContactInfoValue>{info.value}</S.ContactInfoValue>
                    </S.ContactInfoContent>
                  </S.ContactInfoItem>
                </motion.div>
              ))}
            </S.ContactInfoList>
          </S.ContactInfoCard>
        </S.ContactColumn>

        <S.ContactColumn
          as={motion.div}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <S.ContactFormCard>
            <S.FormTitle>Send Me a Message</S.FormTitle>
            <S.Form onSubmit={handleSubmit}>
              <S.FormGroup>
                <S.FormLabel>Name</S.FormLabel>
                <S.FormInput
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </S.FormGroup>
              <S.FormGroup>
                <S.FormLabel>Email</S.FormLabel>
                <S.FormInput
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </S.FormGroup>
              <S.FormGroup>
                <S.FormLabel>Message</S.FormLabel>
                <S.FormTextarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your Message..."
                />
              </S.FormGroup>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <S.SubmitButton type="submit">Send Message</S.SubmitButton>
              </motion.div>
            </S.Form>
          </S.ContactFormCard>
        </S.ContactColumn>
      </S.ContactContent>
    </S.ContactContainer>
  );
};

export default Contact;
