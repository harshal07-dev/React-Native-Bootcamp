import DayListItem from "@/src/components/core/DayListItem";
import { FlatList, StyleSheet, View } from "react-native";

export default function Index() {
  // const days = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
  const days = [...Array(24)].map((val, index) => index + 1)
  return (
    <View style={styles.container}>
        
        <FlatList
        contentContainerStyle={styles.content}
        columnWrapperStyle={styles.column}
        numColumns={2}
        data={days}
        renderItem={({item}) => (
         <DayListItem day={item}/> 
        )}/>
        {/* {days.map((day) => (
          <View style={styles.box} key={day}>
            <Text style={styles.text} >{day}</Text>
          </View>
        ))} */}

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  content: {
    gap: 10,
    padding: 10,
  },
  column: {
    gap: 10,
  },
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