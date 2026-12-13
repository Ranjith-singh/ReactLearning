import axios from "axios"
import { moneyFormat } from "../../utils/Money"
import { useNavigate } from "react-router";

export function PaymentSummary({paymentSummary, getCartItems}) {
    const navigate= useNavigate();
    const placeOrder= async()=> {
        await axios.post('/api/orders');
        await getCartItems();
        navigate('/orders');
    }
    return (
        <div className="payment-summary">
            <div className="payment-summary-title">
                Payment Summary
            </div>

            <div className="payment-summary-row">
                <div data-testid="payment-summary-row-totalItems">
                    Items ({paymentSummary.totalItems}):</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.productCostCents)}</div>
            </div>

            <div
                className="payment-summary-row"
                data-testid="payment-summary-row-Shipping"
            >
                <div>Shipping &amp; handling:</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.shippingCostCents)}</div>
            </div>

            <div className="payment-summary-row subtotal-row"
                data-testid="payment-summary-row-before-tax"
            >
                <div>Total before tax:</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.totalCostBeforeTaxCents)}</div>
            </div>

            <div className="payment-summary-row"
                data-testid="payment-summary-row-tax"
            >
                <div>Estimated tax (10%):</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.taxCents)}</div>
            </div>

            <div className="payment-summary-row total-row"
                data-testid="payment-summary-row-total"
            >
                <div>Order total:</div>
                <div className="payment-summary-money">{moneyFormat(paymentSummary.totalCostCents)}</div>
            </div>

            <button
                className="place-order-button button-primary"
                data-testid='place-order-button'
                onClick={placeOrder}
            >
                Place your order
            </button>
        </div>
    )
}