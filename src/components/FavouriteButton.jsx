import { Button } from 'react-bootstrap'
import { Heart, HeartFill } from 'react-bootstrap-icons'
import { useDispatch, useSelector } from 'react-redux'
import { addFavourite, removeFavourite } from '../redux/favouritesSlice'

function FavouriteButton({ track, className }) {
  const favourites = useSelector((state) => state.favourites.list)
  const dispatch = useDispatch()

  const isFavourite = favourites.find((favourite) => favourite.id === track.id)

  const handleClick = (e) => {
    e.stopPropagation()
    if (isFavourite) {
      dispatch(removeFavourite(track.id))
    } else {
      dispatch(addFavourite(track))
    }
  }

  let content
  let label

  if (isFavourite) {
    content = <HeartFill className="text-spotify" />
    label = `Togli ${track.title} dai preferiti`
  } else {
    content = <Heart className="text-white" />
    label = `Aggiungi ${track.title} ai preferiti`
  }

  return (
    <Button variant="link" className={`p-0 lh-1 ${className}`} onClick={handleClick} aria-label={label}>
      {content}
    </Button>
  )
}

export default FavouriteButton
