import { Button, Text } from '@react-navigation/elements'
import { StaticScreenProps } from '@react-navigation/native'
import { StyleSheet, View } from 'react-native'

type Props = StaticScreenProps<{
  user: string
}>

export function Profile({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text>{route.params.user}'s Profile</Text>
      {/* すでにProfileページにいるので押しても何も起こらない */}
      <Button screen='Profile' params={{ user: 'jane' }}>
        Go to Profile
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10
  }
})
