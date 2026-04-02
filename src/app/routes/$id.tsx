import { customers } from '@store'
import { createFileRoute, notFound } from '@tanstack/react-router'

import { CustomerDetails } from '@pages/customer-details'

export const Route = createFileRoute('/$id')({
  loader: ({ params: { id } }) => {
    const customer = customers.getCustomerById(id)

    if (!customer) {
      throw notFound()
    }

    return { id }
  },
  component: CustomerDetails,
})
