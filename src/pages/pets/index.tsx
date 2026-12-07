import { View, Text, Image } from '@tarojs/components'
import { useLoad } from '@tarojs/taro'
import './index.scss'

interface Pet {
  id: number
  name: string
  breed: string
  age: string
  tag: string
}

const PET_LIST: Pet[] = [
  { id: 1, name: '豆豆', breed: '金毛寻回犬', age: '2 岁', tag: '活泼' },
  { id: 2, name: '咪咪', breed: '英国短毛猫', age: '1 岁', tag: '粘人' },
  { id: 3, name: '奥利奥', breed: '边境牧羊犬', age: '3 岁', tag: '聪明' }
]

export default function Pets() {
  useLoad(() => {
    console.log('Pets page loaded.')
  })

  return (
    <View className='pets container'>
      <Text className='page-title'>我的宠物</Text>
      <Text className='page-tip'>以下数据为占位数据，后续可替换为来自 Java 后端的接口数据。</Text>

      {PET_LIST.map(pet => (
        <View key={pet.id} className='pet-card card'>
          <View className='pet-avatar'>
            <Text className='pet-emoji'>🐾</Text>
          </View>
          <View className='pet-info'>
            <Text className='pet-name'>{pet.name}</Text>
            <Text className='pet-meta'>{pet.breed} · {pet.age}</Text>
            <View className='pet-tag'>
              <Text className='pet-tag-text'>{pet.tag}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  )
}
