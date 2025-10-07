// Mobile app for మన బొలిశెట్టి (Mana Bolisetti)
// This page redirects to the main app

import React, { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

const Index = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Redirect to home page
    navigation.navigate("Home" as never);
  }, [navigation]);

  return null;
};

export default Index;
