import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Text, View } from 'react-native';
import { RootStackParams } from '../../routes/StackNavigator';
import { globalStyles } from '../../themes/theme';
import { useEffect } from 'react';

export const ProductScreen = () => {
  const params = useRoute<RouteProp<RootStackParams, 'Producto'>>().params;
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: params.name,
    });
  }, []);

  return (
    <View style={globalStyles.container}>
      <Text
        style={{
          fontSize: 20,
          textAlign: 'center',
        }}
      >
        Welcome!! {params.id} - {params.name}{' '}
      </Text>
    </View>
  );
};
