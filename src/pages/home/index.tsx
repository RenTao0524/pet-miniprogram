import { View, Text, Image } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

export default function Home() {
  useLoad(() => {
    console.log('Home page loaded.')
  })

  return (
    <View className='home container'>
      <View className='hero card'>
        <Text className='hero-title'>欢迎来到宠物小家</Text>
        <Text className='hero-subtitle'>记录、发现并陪伴你的毛孩子</Text>
      </View>

      <View className='feature-grid'>
        <View className='feature-item card'>
          <Text className='feature-title'>🐶 宠物列表</Text>
          <Text className='desc'>浏览你已添加的宠物信息</Text>
        </View>
        <View className='feature-item card'>
          <Text className='feature-title'>🏥 健康提醒</Text>
          <Text className='desc'>疫苗、驱虫、体检计划（占位）</Text>
        </View>
        <View className='feature-item card'>
          <Text className='feature-title'>📷 萌宠相册</Text>
          <Text className='desc'>保存毛孩子的成长瞬间（占位）</Text>
        </View>
      </View>
    </View>
  )
}
