import { View, Text, Button } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

export default function Profile() {
  useLoad(() => {
    console.log('Profile page loaded.')
  })

  return (
    <View className='profile container'>
      <View className='user-card card'>
        <View className='avatar'>
          <Text className='avatar-text'>我</Text>
        </View>
        <Text className='nickname'>铲屎官</Text>
        <Text className='user-id'>ID: 88888888</Text>
      </View>

      <View className='menu card'>
        <View className='menu-item'>
          <Text className='menu-text'>我的宠物</Text>
          <Text className='menu-arrow'>›</Text>
        </View>
        <View className='menu-item'>
          <Text className='menu-text'>设置</Text>
          <Text className='menu-arrow'>›</Text>
        </View>
        <View className='menu-item'>
          <Text className='menu-text'>关于</Text>
          <Text className='menu-arrow'>›</Text>
        </View>
      </View>

      <Text className='placeholder-note'>本页面为占位页面，用于展示“我的”常见结构。</Text>
    </View>
  )
}
