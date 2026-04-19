
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const navigation = useNavigation<NavProp>();

// Go to another screen
navigation.navigate('Detail', { id: item.id });

// Go back
navigation.goBack();