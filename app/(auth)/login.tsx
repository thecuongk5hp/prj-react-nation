import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+84");
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleContinue = () => {
    if (!phone || phone.trim().length < 9) {
      Alert.alert("Lỗi", "Vui lòng nhập số điện thoại hợp lệ");
      return;
    }

    const fullPhone = `${countryCode}${phone}`;
    // Navigate to password screen with phone number
    router.push({
      pathname: "/(auth)/password",
      params: { phone: fullPhone },
    } as any);
  };

  const isContinueDisabled = !phone || phone.trim().length < 9;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nhập số điện thoại</Text>
        <View style={styles.backButtonPlaceholder} />
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Phone Number Input */}
        <View style={styles.phoneInputContainer}>
          {/* Country Code Selector */}
          <TouchableOpacity
            style={styles.countryCodeContainer}
            onPress={() => setShowCountryPicker(!showCountryPicker)}
            activeOpacity={0.8}
          >
            <Text style={styles.countryCodeText}>{countryCode}</Text>
            <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.inputDivider} />

          {/* Phone Number Input */}
          <TextInput
            placeholder=""
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.phoneInput}
            placeholderTextColor="#9CA3AF"
            autoFocus
          />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.continueButton,
            isContinueDisabled && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          activeOpacity={0.8}
          disabled={isContinueDisabled}
        >
          <Text
            style={[
              styles.continueButtonText,
              isContinueDisabled && styles.continueButtonTextDisabled,
            ]}
          >
            Tiếp tục
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Bạn chưa có tài khoản? </Text>
        <TouchableOpacity onPress={() => router.push("/(auth)/register" as any)}>
          <Text style={styles.footerLink}>Tạo tài khoản</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: "#000000",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonPlaceholder: {
    width: 40,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#00A5FF",
    borderRadius: 12,
    backgroundColor: "#1F2937",
    overflow: "hidden",
    marginBottom: 24,
  },
  countryCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#111827",
    borderRightWidth: 1,
    borderRightColor: "#374151",
  },
  countryCodeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    marginRight: 8,
  },
  inputDivider: {
    width: 1,
    height: 24,
    backgroundColor: "#374151",
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: "#FFFFFF",
    backgroundColor: "#1F2937",
  },
  continueButton: {
    backgroundColor: "#00A5FF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  continueButtonDisabled: {
    backgroundColor: "#1F2937",
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  continueButtonTextDisabled: {
    color: "#6B7280",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  footerText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  footerLink: {
    color: "#00A5FF",
    fontSize: 14,
    fontWeight: "500",
  },
});
