import { useParams } from '@tanstack/react-router'
import { observer } from 'mobx-react-lite'

import { customers } from '@entities/customer'

import { Header, VisitList } from './components'

export const CustomerDetails = observer(() => {
  const { id } = useParams({ strict: false })

  const customer = customers.getCustomerById(id!)

  return (
    customer && (
      <>
        <Header
          name={customer.name}
          tel={customer.tel}
          customerId={customer.id}
        />
        <VisitList visits={customer.visits} customerId={customer.id} />
      </>
    )
  )
})
