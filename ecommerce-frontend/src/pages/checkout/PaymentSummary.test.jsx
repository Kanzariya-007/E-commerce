import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { Location, PaymentSummary } from './PaymentSummary';

vi.mock('axios');

describe('PaymentSummary component', async () => {
  let loadCart;
  let user;
  let paymentSummary = {
    "totalItems": 3,
    "productCostCents": 4275,
    "shippingCostCents": 0,
    "totalCostBeforeTaxCents": 4275,
    "taxCents": 428,
    "totalCostCents": 4703
  };

  beforeEach(() => {
    loadCart = vi.fn();



    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    );

    user = userEvent.setup();
  });

  it('displays each payment summary row correctly', async () => {
    const paymentSummaryRows = await screen.findAllByTestId('payment-summary-row');

    expect(
      within(paymentSummaryRows[0]).getByTestId('payment-summary-money')
    ).toHaveTextContent('$42.75');

    expect(
      within(paymentSummaryRows[1]).getByTestId('payment-summary-money')
    ).toHaveTextContent('$0.00');

    expect(
      within(paymentSummaryRows[2]).getByTestId('payment-summary-money')
    ).toHaveTextContent('$42.75');

    expect(
      within(paymentSummaryRows[3]).getByTestId('payment-summary-money')
    ).toHaveTextContent('$4.28');

    expect(
      within(paymentSummaryRows[4]).getByTestId('payment-summary-money')
    ).toHaveTextContent('$47.03');
  });

  it('place the order', async () => {
    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalled('/api/cart-items');
  });

  it('display the url path', async () => {
    const location = await screen.getByTestId('url-path');

    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);
    
    expect(location).toHaveTextContent('/orders');
  });
})