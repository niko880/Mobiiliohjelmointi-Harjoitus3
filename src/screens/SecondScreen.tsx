import { View, Text } from 'react-native';
import globalstyle from '../styles/globalstyle';

export default function SecondScreen() {
    return (
        <View style={globalstyle.container}>
            <Text style={globalstyle.text}>SecondScreen</Text>
        </View>
    );
};