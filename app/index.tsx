import { useRouter } from "expo-router"
import React from "react"
import { Button, Text, View } from "react-native"

export default function Index() {
  const router = useRouter()

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}>
        <Button
          title="details"
          onPress={() => {
            router.push("/details")
          }}
        />

        <Text>Edit app/index.tsx to edit this screen.</Text>
      </View>
    </>
  )
}
