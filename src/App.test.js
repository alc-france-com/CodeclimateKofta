// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CodeclimateKofta title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CodeclimateKofta/i);
    expect(titleElement).toBeInTheDocument();
});
