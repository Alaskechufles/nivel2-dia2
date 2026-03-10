function Card(props) {
    return (
        <div className=" bg-white p-4 rounded-2xl w-50">
            <img src="https://placecats.com/300/200" alt="gato" />
            <h2 className=" font-bold">{props.title}</h2>
            <p className={props.estilos} >{props.description}</p>
        </div>
    )
}

export default Card