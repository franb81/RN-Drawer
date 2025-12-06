import { NavigationContainer } from '@react-navigation/native';
import { AboutScreen } from './presentation/screens/about/AboutScreen';
import { StackNavigator } from './presentation/routes/StackNavigator';
import { SideMenuNavigator } from './presentation/routes/SideMenuNavigator';

export const App = () => {
  return (
    <NavigationContainer>
      <SideMenuNavigator />
    </NavigationContainer>
  );
};
