function UserCard(props) {
    const cardStyle = {
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "200px",
        textAlign: "center",
        border: "1px solid #ddd"
    };

    const imageStyle = {
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        objectFit: "cover"
    };

    return (
        <div style={cardStyle}>
            <img src={props.avatar} style={imageStyle} />
            <h3>{props.name}</h3>
            <p>Age: {props.age}</p>
        </div>
    );
}

export default UserCard;