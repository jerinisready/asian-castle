import { TableOrderProvider } from '../features/table-order/TableOrderProvider'
import { Shell } from './Shell'

export function App() {
  return (
    <TableOrderProvider>
      <Shell />
    </TableOrderProvider>
  )
}
