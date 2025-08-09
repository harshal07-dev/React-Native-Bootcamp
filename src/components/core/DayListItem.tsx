import { StyleSheet, Text, View } from "react-native"

type DayListItem = {
    day: number,
}

export default function DayListItem({day}: DayListItem) {
    // console.log(props)
    return(
        <View style={styles.box}>
            <Text style={styles.text}>{day}</Text>
        </View>

    )
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: '#7678ED',

    borderWidth: 4,
    borderRadius: 20,
    borderColor: '#9b4521',

    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontSize: 50,
    textAlign: 'center',
    fontStyle: 'italic'
  }
})