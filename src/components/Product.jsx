import { Link } from "react-router-dom";

function Product({ product }) {
    const { id, title, price, description, category, image, rating } = product;

    return (
        <Link to={`/products/${id}`} className="d-flex flex-fill text-decoration-none">
            <div className="card-element flex-fill card-bg text-center px-20">
                <h2 className="card-title">{title}</h2>
                <img className="img-size" src={image} alt={title} />
            </div>
        </Link>
    )
}

export default Product;