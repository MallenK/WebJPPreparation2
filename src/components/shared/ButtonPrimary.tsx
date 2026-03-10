import { Button, ButtonProps } from '@mantine/core';
import { Link } from 'react-router-dom';
import { ReactNode } from 'react';

interface ButtonPrimaryProps extends ButtonProps {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  className?: string;
}

export default function ButtonPrimary({ children, to, onClick, className, ...props }: ButtonPrimaryProps) {
  if (to) {
    return (
      <Button
        component={Link}
        to={to}
        color="brand"
        className={`hover:bg-cerulean transition-colors ${className || ''}`}
        {...props}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      onClick={onClick}
      color="brand"
      className={`hover:bg-cerulean transition-colors ${className || ''}`}
      {...props}
    >
      {children}
    </Button>
  );
}
