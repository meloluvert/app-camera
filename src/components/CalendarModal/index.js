import React from "react";
import { Container, ButtonFilterText, ModalContent, ButtonFilter } from "./styles";
import { TouchableWithoutFeedback, View } from "react-native";


import { Calendar, LocaleConfig } from 'react-native-calendars';
import { set } from "date-fns";
import { ptBR } from "./localeCalendar";
LocaleConfig.locales['pt-br'] = ptBR;
LocaleConfig.defaultLocale = 'pt-br';
export default function CalendarModal({ setVisible, handleFilter }) {
    const [dateNow, setDateNow] = React.useState(new Date());
    const [markedDates, setMarkedDates] = React.useState({});

    function handleOnDayPress(date) {
        setDateNow(new Date(date.dateString));
        let markedDay ={}
        markedDay[date.dateString] = { 
            selected: true, 
            selectedColor: "#4900c3",
            selectedTextColor: "#fff"
         }
        setMarkedDates(markedDay);

    }
    function handleFilterDate() {
        handleFilter(dateNow);
        setVisible();
    }
    return (
        <Container>
            <ButtonFilterText>Filtrar por data</ButtonFilterText>

            <TouchableWithoutFeedback onPress={setVisible}>
                <View style={{ flex: 1 }}></View>
            </TouchableWithoutFeedback>

            <ModalContent>
                <Calendar
                    current={dateNow}
                    enableSwipeMonths={true}
                    markedDates={markedDates}
                    theme={{
                        todayTextColor: "#f00",
                        selectedDayBackgroundColor: "#0094f7",
                        arrowColor: "#4900c2",
                        selectedDayTextColor: "#fff"
                    }}
                    onDayPress={handleOnDayPress}
                />
                <ButtonFilter onPress={handleFilterDate}>
                    <ButtonFilterText>Filtrar</ButtonFilterText>
                </ButtonFilter>

            </ModalContent>
        </Container>
    );
}