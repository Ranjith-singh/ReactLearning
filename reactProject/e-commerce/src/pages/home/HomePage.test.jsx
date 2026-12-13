import {beforeEach, describe, expect, it, vi} from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { data, MemoryRouter } from 'react-router';
import { HomePage } from './HomePage';

vi.mock('axios');

describe('HomePage Component', ()=> {

    let products;

    let getCartItems;
    let addToCart;
    let user;

    beforeEach(()=> {
        products= [
            {
                "id": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                "image": "images/products/athletic-cotton-socks-6-pairs.jpg",
                "name": "Black and Gray Athletic Cotton Socks - 6 Pairs",
                "rating": {
                "stars": 4.5,
                "count": 87
                },
                "priceCents": 1090,
                "keywords": ["socks", "sports", "apparel"]
            },
            {
                "id": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                "image": "images/products/intermediate-composite-basketball.jpg",
                "name": "Intermediate Size Basketball",
                "rating": {
                "stars": 4,
                "count": 127
                },
                "priceCents": 2095,
                "keywords": ["sports", "basketballs"]
            }
        ]

        getCartItems= vi.fn();
        addToCart= vi.fn();

        axios.get.mockImplementation((urlPath)=> {
            if(urlPath == '/api/products') {
                return {
                    data : products
                };
            }
        });

        render(
            <MemoryRouter>
                <HomePage
                    cartItems={[]}
                    getCartItems={getCartItems}
                    addToCart={addToCart}
                />
            </MemoryRouter>
        );

        user= userEvent.setup();
    });

    it('return products to screen using mock implementation', async()=> {
        const productContainers= await screen.findAllByTestId('product-container');
        expect(productContainers.length).toBe(2);
        expect(
            within(productContainers[0])
            .getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
        ).toBeInTheDocument()
    })

    it('add to cart functionality for all products in grid', async()=> {
        const productContainers= await screen.findAllByTestId('product-container');
        const addToCart1= within(productContainers[0]).getByTestId('add-to-cart-button');
        const addToCart2= within(productContainers[1]).getByTestId('add-to-cart-button');

        const quantitySelector1= within(productContainers[0]).getByTestId('quantitySelector');
        await user.selectOptions(quantitySelector1, '2');

        const quantitySelector2= within(productContainers[1]).getByTestId('quantitySelector');
        await user.selectOptions(quantitySelector2, '3');

        await user.click(addToCart1);
        await user.click(addToCart2);

        expect(addToCart).toHaveBeenNthCalledWith(1,
            'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            2
        );

        expect(addToCart).toHaveBeenNthCalledWith(2,
            '15b6fc6f-327a-4ec4-896f-486349e85a3d',
            3
        );
    })
})