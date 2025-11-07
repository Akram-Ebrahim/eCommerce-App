import { Heading } from "@components/common";
import { Loading } from "@components/feedback";
import { Table, Modal } from "react-bootstrap";
import ProductInfo from "@components/ecommerce/ProductInfo/ProductInfo";
import useOrders from "@hooks/useOrders";

const Orders = () => {
  const { 
    error,
    loading,
    showModal,
    orderList,
    selectedProducts,
    closeModalHandler,
    viewDetailsHandler
  } = useOrders();
  
  return (
  <>
  <Modal show={showModal} onHide={closeModalHandler} backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Products Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {selectedProducts.map(product => (
          <ProductInfo 
            key={product.id} 
            title={product.title} 
            price={product.price} 
            image={product.image} 
            quantity={product.quantity}
            direction="column"
            style={{marginBottom: "10px"}}
          />
        ))}
      </Modal.Body>
    </Modal>
    <Heading title="My Orders" />
    <Loading error={error} status={loading} type="table">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Order Number</th>
            <th>Items</th>
            <th>Total Price</th>
          </tr>
        </thead>
        <tbody>
          {orderList.map(order => (
            <tr key={order.id}>
              <td># {order.id}</td>
              <td>
                {order.items.length} item(s) / 
                <span style={{textDecoration: "underline", cursor: "pointer"}} onClick={() => viewDetailsHandler(order.id)}>
                  Product Details
                </span>
              </td>
              <td>{order.subtotal.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Loading>
  </>
);
};

export default Orders;
