import { Appbar } from 'react-native-paper';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';

export default function MyAppbar({ navigation, back }: NativeStackHeaderProps) {
    return (
        <Appbar.Header>
            <Appbar.Content title="MD Nav Demo" />
            {back ? <Appbar.BackAction
                onPress={() => navigation.goBack()}
                /> : null}
            {!back ? <Appbar.Action
                onPress={() => navigation.navigate('SecondScreen')}
                icon="arrow-right"
                /> : null}
        </Appbar.Header>
    )
};