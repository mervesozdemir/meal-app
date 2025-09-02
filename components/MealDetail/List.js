import { View,Text,StyleSheet,ScrollView } from "react-native";
function List({data}){
return data.map((dataPoint) => (
       <View key={dataPoint} style={styles.listItem} >
        <Text style={styles.itemText}>{dataPoint}</Text>
     </View>
      ));

}
 
export default List;
const styles=StyleSheet.create({
 listItem:{
    borderRadius:16,
    paddingHorizontal:2,
    paddingVertical:4,
    marginHorizontal:12,
    marginVertical:4,
    backgroundColor:'#e2af90ff'
 },
 itemText:{
    color:'#351401',
    textAlign:'center',
 }
});