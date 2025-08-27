import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import type { BoardConfiguration, Property } from '@/types/game';
import { getDefaultBoard } from '@/data/defaultBoard';

export function useBoardEditor() {
  const [currentBoard, setCurrentBoard] = useState<BoardConfiguration>(getDefaultBoard());
  const [savedBoards, setSavedBoards] = useState<BoardConfiguration[]>([]);

  useEffect(() => {
    loadSavedBoards();
  }, []);

  const loadSavedBoards = async () => {
    try {
      // In a real app, this would load from AsyncStorage or similar
      // For now, we'll use the default board as an example
      setSavedBoards([getDefaultBoard()]);
    } catch (error) {
      console.error('Failed to load saved boards:', error);
    }
  };

  const updateProperty = (propertyId: string, field: string, value: string) => {
    setCurrentBoard(prev => ({
      ...prev,
      properties: prev.properties.map(property => {
        if (property.id === propertyId) {
          return {
            ...property,
            [field]: field === 'price' || field === 'houseCost' || field === 'hotelCost' 
              ? parseInt(value) || 0 
              : value
          };
        }
        return property;
      })
    }));
  };

  const updateCorner = (corner: keyof BoardConfiguration['corners'], value: string) => {
    setCurrentBoard(prev => ({
      ...prev,
      corners: {
        ...prev.corners,
        [corner]: value
      }
    }));
  };

  const saveBoard = async (board: BoardConfiguration) => {
    try {
      const updatedBoards = [...savedBoards];
      const existingIndex = updatedBoards.findIndex(b => b.id === board.id);
      
      if (existingIndex >= 0) {
        updatedBoards[existingIndex] = board;
      } else {
        updatedBoards.push({ ...board, id: Date.now().toString() });
      }
      
      setSavedBoards(updatedBoards);
      setCurrentBoard(board);
      
      // In a real app, save to AsyncStorage here
      Alert.alert('Success', 'Board saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save board');
    }
  };

  const loadBoard = (boardId: string) => {
    const board = savedBoards.find(b => b.id === boardId);
    if (board) {
      setCurrentBoard(board);
    }
  };

  const createNewBoard = () => {
    const newBoard: BoardConfiguration = {
      ...getDefaultBoard(),
      id: Date.now().toString(),
      name: `Custom Board ${savedBoards.length + 1}`
    };
    setCurrentBoard(newBoard);
  };

  const deleteBoard = async (boardId: string) => {
    try {
      setSavedBoards(prev => prev.filter(board => board.id !== boardId));
      Alert.alert('Success', 'Board deleted successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to delete board');
    }
  };

  const exportBoard = (board: BoardConfiguration) => {
    try {
      const boardJSON = JSON.stringify(board, null, 2);
      // In a real app, this would trigger a file download or share dialog
      console.log('Export board JSON:', boardJSON);
      Alert.alert('Export', 'Board exported to console (in a real app, this would download a file)');
    } catch (error) {
      Alert.alert('Error', 'Failed to export board');
    }
  };

  const importBoard = () => {
    // In a real app, this would open a file picker
    Alert.alert('Import', 'In a real app, this would open a file picker to import a JSON board file');
  };

  return {
    currentBoard,
    savedBoards,
    updateProperty,
    updateCorner,
    saveBoard,
    loadBoard,
    createNewBoard,
    deleteBoard,
    exportBoard,
    importBoard,
  };
}