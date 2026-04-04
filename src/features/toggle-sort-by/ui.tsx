import { Button } from '@components'
import { ArrowDownAz, CalendarArrowDown } from 'lucide-react'
import { observer } from 'mobx-react-lite'

import { useToggleSortBy } from './model'

export const ToggleSortBy = observer(() => {
  const { sortBy, handleClick } = useToggleSortBy()

  const icons = {
    name: <ArrowDownAz />,
    date: <CalendarArrowDown />,
  }

  return (
    <Button onClick={handleClick} size="icon" variant="ghost">
      {icons[sortBy]}
    </Button>
  )
})
