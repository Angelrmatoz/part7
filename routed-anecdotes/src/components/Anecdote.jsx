import {useParams} from "react-router-dom";

const Anecdote = ({ anecdotes }) => {
    const {id} = useParams()
    const anecdote = anecdotes.find(a => a.id === Number(id))
    if (!anecdote) return <div>No encontrada</div>
    return (
        <div>
            <h2>{anecdote.content} by {anecdote.author}</h2>
            <div>has {anecdote.votes} votes</div>
            <div>for more info see <a href={anecdote.info}>{anecdote.info}</a></div>
        </div>
    );
}

    export default Anecdote;