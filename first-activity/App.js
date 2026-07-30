import React from "react";
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  Image,
  useColorScheme,
} from "react-native";

import { styles } from "./styles";

export default function App() {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#121212"
        barStyle={isDarkMode ? "light-content" : "dark-content"}
      />

      <View style={styles.card}>

        {/* Header with Geometric Shapes */}
        <View style={styles.headerBackground}>
          <View style={styles.headerShapeCircle1} />
          <View style={styles.headerShapeCircle2} />
          <View style={styles.headerAccentLine} />
        </View>

        {/* Profile Picture */}
        <View style={styles.profileImageContainer}>
          <View style={styles.profileImageOuterRing}>
            <Image
              source={require("./assets/luis.jpeg")}
              style={styles.profileImage}
            />
          </View>
        </View>

        {/* Body */}
        <View style={styles.body}>

          <Text style={styles.name}>
            Luis Ching
          </Text>

          <Text style={styles.handle}>
            @fyz.lueee
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              Mobile Programming Student
            </Text>
          </View>

          <Text style={styles.subtitle}>
            IT3A | System Engineering Student
          </Text>

          {/* Divider with Center Diamond */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <View style={styles.dividerDiamond} />
            <View style={styles.dividerLine} />
          </View>

          {/* Contact Information */}
          <View style={styles.infoList}>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>💼</Text>
                <Text style={styles.infoLabel}>LinkedIn</Text>
              </View>

              <Text style={styles.infoValue}>
                @luis_ching
              </Text>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>{"</>"}</Text>
                <Text style={styles.infoLabel}>GitHub</Text>
              </View>

              <Text style={styles.infoValue}>
                @condones-bit
              </Text>
            </View>

            {/* Instagram Row */}
            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>📸</Text>
                <Text style={styles.infoLabel}>Instagram</Text>
              </View>

              <Text style={styles.infoValue}>
                @fyz.lueee
              </Text>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.icon}>✉️</Text>
                <Text style={styles.infoLabel}>Email</Text>
              </View>

              <Text style={styles.infoValue}>
                jakeching15@gmail.com
              </Text>
            </View>

          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}