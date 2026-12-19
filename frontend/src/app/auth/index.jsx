import AuthLayout from '@/components/layouts/auth.layout';
import React from 'react';
import SignIn from './sigin';
import SignUp from './signup';

const SignInPage = () => {
  return (
    <AuthLayout title="Welcome Back" description="Student demo, unaffiliated with Booking.com. Use test credentials only.">
      <SignIn />
    </AuthLayout>
  );
};

const SignUpPage = () => {
  return (
    <AuthLayout
      title="Create Account"
      description="Student demo, unaffiliated with Booking.com. Use fictional details and a unique test password."
    >
      <SignUp />
    </AuthLayout>
  );
};

export { SignInPage, SignUpPage };
