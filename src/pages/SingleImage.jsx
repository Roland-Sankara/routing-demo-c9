import { useParams } from "react-router";

function SingleImage(){
    let {imgId} = useParams();

    let images = [
        {id:1, url:"https://images.pexels.com/photos/667200/pexels-photo-667200.jpeg"},
        {id:2, url:"https://images.pexels.com/photos/1686467/pexels-photo-1686467.jpeg"},
    ]

    return(
        <div>
            <img src={images.find((img)=>img.id == imgId).url} alt=""/>
            
        </div>
    )
}

export default SingleImage;