import { Pressable, Text, View } from 'react-native';
import { globalStyles } from '../../themes/theme';
import { PrimaryButton } from '../../components/shared/PrimaryButton';
import { type NavigationProp, useNavigation } from '@react-navigation/native';
import { type RootStackParams } from '../../routes/StackNavigator';

export const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParams>>();

  return (
    <View style={globalStyles.container}>
      <PrimaryButton
        onPress={() => navigation.navigate('Productos')}
        label="Productos"
      />

      <PrimaryButton
        onPress={() => navigation.navigate('Setting')}
        label="Setting"
      />
    </View>
  );
};
