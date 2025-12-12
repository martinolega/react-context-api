import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";


function SingleProduct() {
    const apiLink = "https://fakestoreapi.com/products";
    const { id } = useParams();
    const { navigate } = useNavigate();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios
            .get(`${apiLink}/${id}`)
            .then((resp) => {
                setProduct(resp.data);
            })
    }, [id]);

    function createStars(rate)
    {
        let filledStars, halfStars, emptyStars;
        let tempRate = Math.round(rate * 2);
        if(tempRate % 2 !== 0)
        {
            halfStars = 1;
            tempRate = tempRate - 1;
        }
        else
        {
            halfStars = 0;
        }
        filledStars = tempRate / 2;
        emptyStars = 5 - filledStars - halfStars;

        const stars = [];
        for(let i = 0; i < filledStars; i++)
        {
            stars.push(<i className="bi bi-star-fill" key={`filled-star-${i}`}></i>)
        }
        for(let i = 0; i < halfStars; i++)
        {
            stars.push(<i className="bi bi-star-half" key={"half-star"}></i>)
        }
        for(let i = 0; i < emptyStars; i++)
        {
            stars.push(<i className="bi bi-star" key={`empty-star-${i}`}></i>)
        }
        return stars;
    }

    return (
        <>
            {
                    product !== null && product.id ? (
                    <div className="container">
                        <h2 className="card-title">{product.title}</h2>
                        <p>{product.price}€</p>
                        <p>{product.description}</p>
                        <p>Category: {product.category}</p>
                        <img className="img-size" src={product.image} alt={product.title} />
                        <p>{product.rating.count} reviews with an average of {product.rating.rate}</p>
                        <p>
                            {createStars(product.rating.rate)}
                        </p>
                    </div>
                    ) :
                    (
                    <div className="container">
                        <p>Errore! Prodotto non esistente</p>
                    </div>
                    )
            }
        </>
    )
}

export default SingleProduct;