import { useRouter } from "expo-router"
import React, { useEffect, useState } from "react"
import { Button, StyleSheet, Text, View } from "react-native"
import {
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from "react-native-google-mobile-ads"

const adUnitId = __DEV__
  ? TestIds.REWARDED
  : "ca-app-pub-3178469435330932/3033968501"

const rewarded = RewardedAd.createForAdRequest(adUnitId, {
  keywords: ["fashion", "clothing"],
})

const details = () => {
  const [loaded, setLoaded] = useState(false)

  const router = useRouter()

  useEffect(() => {
    const unsubscribeLoaded = rewarded.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        setLoaded(true)
      }
    )
    const unsubscribeEarned = rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      (reward) => {
        console.log("User earned reward of ", reward)
      }
    )

    // Start loading the rewarded ad straight away
    rewarded.load()

    // Unsubscribe from events on unmount
    return () => {
      unsubscribeLoaded()
      unsubscribeEarned()
    }
  }, [])

  // No advert ready to show yet
  if (!loaded) {
    return null
  }

  return (
    <View>
      <Text>details</Text>
      <Button
        title="Back"
        onPress={() => {
          rewarded.show()
          router.back()
        }}
      />
    </View>
  )
}

export default details

const styles = StyleSheet.create({})
