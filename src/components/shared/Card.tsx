import { Card as MantineCard, CardProps as MantineCardProps } from '@mantine/core';
import { ReactNode } from 'react';

interface CardProps extends MantineCardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '', ...props }: CardProps) {
  return (
    <MantineCard 
      shadow="sm" 
      padding="lg" 
      radius="md" 
      withBorder 
      className={`hover:shadow-md transition-shadow ${className}`}
      {...props}
    >
      {children}
    </MantineCard>
  );
}

Card.Section = MantineCard.Section;
