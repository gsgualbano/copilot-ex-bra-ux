import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CartPage from './CartPage';
import { CartContext, CartItem } from '../context/CartContext';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./CheckoutModal', () => ({
    default: ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
        <div data-testid="checkout-modal">
            <button onClick={onConfirm} data-testid="confirm-checkout">Confirm</button>
            <button onClick={onCancel} data-testid="cancel-checkout">Cancel</button>
        </div>
    )
}));

const mockCartItems: CartItem[] = [
    {
        id: '1',
        name: 'Test Product 1',
        price: 29.99,
        quantity: 2,
        image: 'test1.jpg',
        reviews: [],
        inStock: true
    },
    {
        id: '2',
        name: 'Test Product 2',
        price: 49.99,
        quantity: 1,
        image: 'test2.jpg',
        reviews: [],
        inStock: true
    }
];

const renderWithCartContext = (cartContext: { cartItems: CartItem[]; addToCart: ReturnType<typeof vi.fn>; clearCart: ReturnType<typeof vi.fn> } = {
    cartItems: mockCartItems,
    addToCart: vi.fn(),
    clearCart: vi.fn()
}) => {
    return render(
        <CartContext.Provider value={cartContext}>
            <CartPage />
        </CartContext.Provider>
    );
};

describe('CartPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('displays cart items when cart has items', () => {
        renderWithCartContext();

        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Checkout' })).toBeInTheDocument();
    });

    it('shows empty cart message when cart has no items', () => {
        renderWithCartContext({
            cartItems: [],
            addToCart: vi.fn(),
            clearCart: vi.fn()
        });

        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Checkout' })).not.toBeInTheDocument();
    });

    it('opens the checkout modal when clicking checkout', () => {
        renderWithCartContext();

        fireEvent.click(screen.getByRole('button', { name: 'Checkout' }));

        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
        expect(screen.getByTestId('confirm-checkout')).toBeInTheDocument();
        expect(screen.getByTestId('cancel-checkout')).toBeInTheDocument();
    });

    it('closes the checkout modal when cancel is clicked', () => {
        renderWithCartContext();

        fireEvent.click(screen.getByRole('button', { name: 'Checkout' }));
        fireEvent.click(screen.getByTestId('cancel-checkout'));

        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
    });

    it('confirms checkout, clears cart and shows processed order', () => {
        const clearCart = vi.fn();

        renderWithCartContext({
            cartItems: mockCartItems,
            addToCart: vi.fn(),
            clearCart
        });

        fireEvent.click(screen.getByRole('button', { name: 'Checkout' }));
        fireEvent.click(screen.getByTestId('confirm-checkout'));

        expect(clearCart).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });
});
