import { View, Text } from 'react-native'
import globalstyle from '../styles/globalstyle'

export default function HomeScreen() {
    return (
        <View style={globalstyle.container}>
            <Text style={globalstyle.text}>HomeScreen</Text>
        </View>
    )
}