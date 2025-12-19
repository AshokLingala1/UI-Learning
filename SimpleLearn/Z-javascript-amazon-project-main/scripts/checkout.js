import { products } from '../data/products.js';
import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadFromStorage } from '../data/cart.js';

renderOrderSummary();
renderPaymentSummary();