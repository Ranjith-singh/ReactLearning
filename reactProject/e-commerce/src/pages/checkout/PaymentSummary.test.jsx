import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, vi } from "vitest";
import { PaymentSummary } from "./PaymentSummary";
import { Location } from "./Location";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import axios from "axios";

vi.mock('axios');

describe('payment Summary Component', ()=> {
    let paymentSummary;
    let getCartItems;

    beforeEach(()=> {
        paymentSummary= {
            "totalItems": 9,
            "productCostCents": 13830,
            "shippingCostCents": 499,
            "totalCostBeforeTaxCents": 14329,
            "taxCents": 1433,
            "totalCostCents": 15762
        }

        getCartItems= vi.fn();

        render(
            <MemoryRouter>
                <PaymentSummary
                    paymentSummary={paymentSummary}
                    getCartItems={getCartItems}
                />
                <Location />
            </MemoryRouter>
        );
    })

    it('doller amount match', ()=> {
        const totalItems= screen.getByTestId('payment-summary-row-totalItems');
        expect(totalItems).toHaveTextContent(9);
        expect(screen.getByTestId('payment-summary-row-Shipping')).toHaveTextContent(4.99);
        expect(screen.getByTestId('payment-summary-row-before-tax')).toHaveTextContent(143.29);
        expect(screen.getByTestId('payment-summary-row-tax')).toHaveTextContent(14.33);
        expect(screen.getByTestId('payment-summary-row-total')).toHaveTextContent(157.62);
    });

    it('place order functionality', async()=> {
        const user= userEvent.setup();
        const placeOrderButton= screen.getByTestId('place-order-button');
        await user.click(placeOrderButton);

        expect(
            axios.post
        ).toHaveBeenCalledWith('/api/orders');
        expect(getCartItems).toHaveBeenCalled();

        expect(
            screen.getByTestId('url-path')
        ).toHaveTextContent('/orders');
    })
})