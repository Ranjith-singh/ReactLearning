import {beforeEach, describe, expect, it, vi} from 'vitest'
import { Product } from './Product'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event';
import axios from 'axios';

vi.mock('axios');

describe('product Component', ()=> {
    let product;

    let getCartItems;
    let addToCart;
    let user;

    beforeEach(()=> {
        product = {
            id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            image: "images/products/athletic-cotton-socks-6-pairs.jpg",
            name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
            rating: {
            stars: 4.5,
            count: 87
            },
            priceCents: 1090,
            keywords: ["socks", "sports", "apparel"]
        }

        getCartItems= vi.fn();
        addToCart= vi.fn();

        render(<Product product={product}
            getCartItems={getCartItems}
            addToCart={addToCart}/>
        );

        user= userEvent.setup();
    })


    it('product details are displayed correctly',()=>{

        expect(screen
            .getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
        ).toBeInTheDocument();

        expect(screen
            .getByText('$10.90')
        ).toBeInTheDocument();
        
        expect(screen
            .getByTestId('product-image-testId')
        ).toHaveAttribute('src', 'images/products/athletic-cotton-socks-6-pairs.jpg');

        expect(screen
            .getByTestId('product-rating-stars-testId')
        ).toHaveAttribute('src', 'images/ratings/rating-45.png')

        expect(screen
            .getByText('87')
        ).toBeInTheDocument();
    });

    it('product Add to cart functionality', async()=> {

        const addToCartButton= screen.getByTestId('add-to-cart-button');
        await user.click(addToCartButton);

        expect(addToCart).toHaveBeenCalledWith(
            'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            1
        );
    });

    it('product quantity check', async()=> {
        expect(screen
            .getByTestId('quantitySelector')
        ).toHaveValue('1');

        const quantitySelector= screen.getByTestId('quantitySelector')
        await user.selectOptions(quantitySelector, '3');

        expect(quantitySelector).toHaveValue('3');

        const addToCartButton= screen.getByTestId('add-to-cart-button');

        await user.click(addToCartButton);
        expect(addToCart).toHaveBeenCalledWith(
            'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            3
        )
    })
})