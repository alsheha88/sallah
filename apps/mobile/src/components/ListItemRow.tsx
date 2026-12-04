import { CurrentList } from '@machlah/shared'
import { View } from 'react-native'
import EmptyImage from './EmptyImage'


type ListItemRowProps = {
    listItem: CurrentList["listItems"][number]
}
export default function ListItemRow() {
  return (
    <View className='px-4 py-3 flex-row items-center bg-surface'>
      <EmptyImage />
    </View>
  )
}
