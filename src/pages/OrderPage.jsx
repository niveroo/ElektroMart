import Banner from "../components/Banner";
import OrderForm from "../components/OrderForm"; //prev version was "Orderform" (register error) docker cant create image
import './OrderPage.css'

const OrderPage = () => {
    return (
        <div className="order-page">
            <Banner />
            <OrderForm />
        </div>
    );
}

export default OrderPage;