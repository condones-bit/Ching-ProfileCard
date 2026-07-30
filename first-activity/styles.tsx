import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#1E1E1E",
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#2C2C2C",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 12,
  },

  headerBackground: {
    height: 140,
    backgroundColor: "#0F0F10",
    position: "relative",
    overflow: "hidden",
  },

  headerShapeCircle1: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#222224",
    top: -50,
    right: -30,
    opacity: 0.6,
  },

  headerShapeCircle2: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2C2C2E",
    top: 20,
    left: -20,
    opacity: 0.4,
  },

  headerAccentLine: {
    position: "absolute",
    width: 180,
    height: 3,
    backgroundColor: "#444446",
    bottom: 25,
    right: -40,
    transform: [{ rotate: "-25deg" }],
  },

  profileImageContainer: {
    alignItems: "center",
    marginTop: -60,
  },

  profileImageOuterRing: {
    backgroundColor: "#1E1E1E",
    padding: 6,
    borderRadius: 75,
    borderWidth: 1.5,
    borderColor: "#3A3A3C",
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  body: {
    padding: 24,
    alignItems: "center",
  },

  name: {
    fontSize: 26,
    fontWeight: "700",
    color: "#F2F2F7",
    letterSpacing: 0.5,
  },

  handle: {
    color: "#8E8E93",
    marginTop: 4,
    marginBottom: 16,
    fontSize: 14,
    fontWeight: "500",
    letterSpacing: 0.8,
  },

  badge: {
    backgroundColor: "#2C2C2E",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#3A3A3C",
  },

  badgeText: {
    color: "#E5E5EA",
    fontWeight: "600",
    fontSize: 13,
    letterSpacing: 0.3,
  },

  subtitle: {
    textAlign: "center",
    color: "#A1A1A6",
    marginTop: 18,
    lineHeight: 22,
    fontSize: 14,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginVertical: 24,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#2C2C2E",
  },

  dividerDiamond: {
    width: 8,
    height: 8,
    backgroundColor: "#444446",
    transform: [{ rotate: "45deg" }],
    marginHorizontal: 12,
  },

  infoList: {
    width: "100%",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    backgroundColor: "#262628",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2F2F31",
  },

  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  icon: {
    fontSize: 16,
    marginRight: 10,
  },

  infoLabel: {
    fontWeight: "600",
    fontSize: 14,
    color: "#E5E5EA",
  },

  infoValue: {
    color: "#8E8E93",
    fontSize: 13,
    fontWeight: "500",
  },
});