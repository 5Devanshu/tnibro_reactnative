import { Platform } from "react-native";
import { TrackierSDK } from 'react-native-trackier';
import analytics from '@react-native-firebase/analytics';

export const getTrackierId = async (): Promise<string | null> => {
  try {
    console.log("Attempting to get Trackier ID...");
    const id = await TrackierSDK.getTrackierId();
    console.log("Successfully got Trackier ID:", id);
    return id;
  } catch (e) {
    console.error("Error getting Trackier ID:", e);
    return null;
  }
};

export async function sendTrackierEvent(eventData) {
  const url = "https://events.trackier.io/v1/s2s-event";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "x-api-key": Platform.OS === 'android' ? '02b22355-5ef7-4018-82b9-2eff558e4a8c' : 'c84af5fa-426f-4dea-8d3c-5ecf90f9c662'
      },
      body: JSON.stringify(eventData)
    });
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
}

export async function setUserPropertyWithTrackierId() {
  try {
    console.log("Starting setUserPropertyWithTrackierId...");
    const trackierId = await getTrackierId();
    console.log("Trackier ID retrieved:", trackierId);
    if (trackierId) {
      console.log("Setting user property with Trackier ID:", trackierId);
      // await analytics().setUserProperty('app_remove', trackierId);
      console.log("User property set successfully");
    } else {
      console.log("No Trackier ID available, skipping user property set");
    }
  } catch (error) {
    console.error("Error in setUserPropertyWithTrackierId:", error);
  }
}