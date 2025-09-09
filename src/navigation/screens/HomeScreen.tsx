import { useNavigation } from '@react-navigation/native'

import { Button, Text, View } from 'react-native'

/**
 * ナビゲーション
 *
 * 基本的なナビゲーション方法は2つある
 * 1. @react-navigation/elementsから提供されているButtonコンポーネントを使用
 * 2. @react-navigation/elementsから提供されているカスタムフックを使用
 * どちらも動きは同じだがコンポーネント上での柔軟性が違う
 * 複雑な条件などが絡んでくる場合はカスタムフックを使用する方が良さそう
 * スタックは訪れたページ毎に積み上がる
 * スタックが複数積み上がるような仕組みの場合はHomeに戻るようなボタンを設けるとUX的に良い
 * ページ同じページには遷移しない
 */
export function HomeScreen() {
  const navigation = useNavigation()

  return (
    <View>
      <Text>Home Screen</Text>
      {/* カスタムフックを使用するパターン */}
      <Button
        title='Go to Profile'
        onPress={() => navigation.navigate('Profile', { user: 'jane' })}
      />
      {/* コンポーネントを使用するパターン */}
      {/* <Button screen='Profile' params={{ user: 'jane' }}>
        Go to Profile
      </Button> */}
    </View>
  )
}
