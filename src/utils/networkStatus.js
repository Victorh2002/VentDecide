import NetInfo from '@react-native-community/netinfo';

export async function checkNetworkConnectivity() {
    const state = await NetInfo.fetch();
    return state.isConnected ?? false;
}