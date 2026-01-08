'use server'

import { appendContactFormData, appendNewsletterData } from '@/lib/google-sheets';

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Contact form submission handler
export async function submitContactForm(formData) {
  try {
    // Extract form data
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const phone = formData.get('phone');
    
    // Basic validation
    if (!name || name.trim() === '') {
      return { success: false, error: 'Name is required' };
    }
    
    if (!email || !isValidEmail(email)) {
      return { success: false, error: 'Valid email is required' };
    }
    
    if (!message || message.trim() === '') {
      return { success: false, error: 'Message is required' };
    }
    
    // Append to Google Sheets
    const result = await appendContactFormData({
      name,
      email,
      message,
      phone
    });
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to submit form');
    }
    
    return { 
      success: true, 
      message: 'Thank you for your message! We will get back to you soon.' 
    };
    
  } catch (error) {
    console.error('Contact form submission error:', error);
    return { 
      success: false, 
      error: 'Something went wrong. Please try again later.' 
    };
  }
}

// Newsletter subscription handler
export async function subscribeToNewsletter(formData) {
  try {
    // Extract form data
    const email = formData.get('email');
    
    // Basic validation
    if (!email || !isValidEmail(email)) {
      return { success: false, error: 'Valid email is required' };
    }
    
    // Append to Google Sheets
    const result = await appendNewsletterData({ email });
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to subscribe');
    }
    
    return { 
      success: true, 
      message: 'Thank you for subscribing to our newsletter!' 
    };
    
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return { 
      success: false, 
      error: 'Something went wrong. Please try again later.' 
    };
  }
}
