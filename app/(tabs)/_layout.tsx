import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="tabs/index"
        options={{ title: 'Inicio' }}
      />
      <Tabs.Screen
        name="tabs/contador"
        options={{ title: 'Contador' }}
      />
      <Tabs.Screen
        name="tabs/perfil"
        options={{ title: 'Perfil' }}
      />
    </Tabs>
  );
}
